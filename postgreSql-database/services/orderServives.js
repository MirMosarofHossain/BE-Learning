import prisma from "../config/prisma.js"
import { AppError } from "../error.js";

// CREATE ORDER
export const createOrder = async (orderData) => {
  const { userId, items } = orderData;

  return await prisma.$transaction(async (tx) => {
    // 1. Check user existence
    const user = await tx.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new AppError({msg:"User not found", statusCode: 404});
    }

    // 2. Reject duplicate products
    const productIds = items.map((item) => item.productId);

    if (new Set(productIds).size !== productIds.length) {
      throw new AppError({msg: "Duplicate products are not allowed", statusCode: 400});
    }

    // 3. Fetch products
    const products = await tx.product.findMany({
      where: {
        id: { in: productIds },
      },
    });

    if (products.length !== productIds.length) {
      throw new AppError({msg:"One or more products not found", statusCode:404});
    }

    // 4. Calculate total using database prices
    const orderItems = items.map((item) => {
      const product = products.find(
        (p) => p.id === item.productId
      );

      return {
        productId: product.id,
        quantity: item.quantity,
        price: product.price,
      };
    });

    const total = orderItems.reduce(
      (sum, item) =>
        sum + Number(item.price) * item.quantity,
      0
    );

    // 5. Create order with order items
    const order = await tx.order.create({
      data: {
        userId,
        total: total.toFixed(2),
        orderItems: {
          create: orderItems,
        },
      },
      include: {
        user: true,
        orderItems: {
          include: {
            product: true,
          },
        },
      },
    });

    return order;
  });
};

// GET ALL ORDERS
export const getAllOrders = async (query) => {
  const page = Math.max(Number(query.page) || 1, 1);
  const limit = Math.min(Math.max(Number(query.limit) || 10, 1), 100);
  const skip = (page - 1) * limit;

  const [orders, total] = await Promise.all([
    prisma.order.findMany({
      skip,
      take: limit,
      orderBy: { id: "desc" },
      include: {
        user: true,
        orderItems: {
          include: {
            product: true,
          },
        },
      },
    }),
    prisma.order.count(),
  ]);

  return {
    data: orders,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

// GET ORDER BY ID
export const getOrderById = async (id) => {
  const order = await prisma.order.findUnique({
    where: { id: Number(id) },
    include: {
      user: true,
      orderItems: {
        include: {
          product: true,
        },
      },
    },
  });

  if (!order) {
    throw new AppError({msg:"Order not found", statusCode: 404});
  }

  return order;
};

// UPDATE ORDER
// Replaces all order items with the submitted items.
export const updateOrder = async (id, payload) => {
  const orderId = Number(id);

  return await prisma.$transaction(async (tx) => {
    const existingOrder = await tx.order.findUnique({
      where: { id: orderId },
    });

    if (!existingOrder) {
      throw new AppError({msg:"Order not found", statusCode: 404});
    }

    const productIds = payload.items.map(
      (item) => item.productId
    );

    if (new Set(productIds).size !== productIds.length) {
      throw new AppError({msg:"Duplicate products are not allowed", statusCode: 400});
    }

    const products = await tx.product.findMany({
      where: {
        id: { in: productIds },
      },
    });

    if (products.length !== productIds.length) {
      throw new AppError({msg:"One or more products not found", statusCode: 404});
    }

    const orderItems = payload.items.map((item) => {
      const product = products.find(
        (p) => p.id === item.productId
      );

      return {
        productId: product.id,
        quantity: item.quantity,
        price: product.price,
      };
    });

    const total = orderItems.reduce(
      (sum, item) =>
        sum + Number(item.price) * item.quantity,
      0
    );

    await tx.orderItem.deleteMany({
      where: { orderId },
    });

    return await tx.order.update({
      where: { id: orderId },
      data: {
        total: total.toFixed(2),
        orderItems: {
          create: orderItems,
        },
      },
      include: {
        user: true,
        orderItems: {
          include: {
            product: true,
          },
        },
      },
    });
  });
};

// DELETE ORDER
export const deleteOrder = async (id) => {
  const orderId = Number(id);

  return await prisma.$transaction(async (tx) => {
    const existingOrder = await tx.order.findUnique({
      where: { id: orderId },
    });

    if (!existingOrder) {
      throw new AppError({msg:"Order not found", statusCode: 404});
    }

    await tx.orderItem.deleteMany({
      where: { orderId },
    });

    return await tx.order.delete({
      where: { id: orderId },
    });
  });
};
