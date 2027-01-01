import poll from "../config/db.js";
import prisma from "../config/prisma.js";
import { AppError } from "../error.js";

export const getAllProducts = async (limit = 100, page = 1, minPrice, maxPrice, search) => {
  const offset = (page - 1) * limit;
  const conditions = [];
  const countCondition = [];
  const values= [limit, offset];
  const countValues = [];

  if(minPrice  !== undefined){
    values.push(minPrice);
    countValues.push(minPrice)
    conditions.push(`price >= $${values.length}`)
    countCondition.push(`price >= $${countValues.length}`);
  }
  if(maxPrice !== undefined){
    values.push(maxPrice);
    countValues.push(maxPrice);
    conditions.push(`price <= $${values.length}`)
    countCondition.push(`price <= $${countValues.length}`);
  }
  if (search !== undefined) {
    const searchValue = `%${search}%`
    values.push(searchValue);
    countValues.push(searchValue);
    conditions.push(`name ILIKE $${values.length}`);
    countCondition.push(`name ILIKE $${countValues.length}`);
  }

  const whereQuery = conditions?.length > 0 ? `WHERE ${conditions.join(" AND ")}`: "";
  const countWhereQuery =
    countCondition?.length > 0 ? `WHERE ${countCondition.join(" AND ")}` : "";
  const query = `SELECT * FROM products
   ${whereQuery}
    ORDER BY id DESC
    LIMIT $1
    OFFSET $2`;
  const countQuery = `SELECT COUNT(*) FROM products ${countWhereQuery}`;
  const [result, countResult] = await Promise.all([
    poll.query(query, values),
    countValues.length ? poll.query(countQuery, countValues) :
    poll.query(countQuery),
  ]);
  return {
    data: result.rows ?? [],
    total: Number(countResult.rows[0].count),
    page,
    limit,
    totalPages: Math.ceil(Number(countResult.rows[0].count) / limit),
  };
};

export const getAllProductsUsingPrisma = async (
  limit = 100,
  page = 1,
  minPrice,
  maxPrice,
  search,
) => {
  const offset = (page - 1) * limit;
  const whereObject = {}

  if (minPrice !== undefined) {
    whereObject.price = {...whereObject.price, gte: Number(minPrice)}
  }
  if (maxPrice !== undefined) {
     whereObject.price = { ...whereObject.price, lte: Number(maxPrice) };
  }
  if (search !== undefined) {
   whereObject.name = {...whereObject.name, contains: search, mode: 'insensitive'}
  }

  const [result, countResult] = await Promise.all([
    prisma.product.findMany({
      where:whereObject,
      orderBy: {
        id: 'desc'
      },
      skip: offset,
      take: limit
    }),
    prisma.product.count({
      where: whereObject
    }),
  ]);
  return {
    data: result ?? [],
    total: countResult,
    page,
    limit,
    totalPages: Math.ceil(Number(countResult) / limit),
  };
};

export const getProductById = async (id) => {
  const query = `SELECT * FROM products WHERE id=$1`;
  const result = await poll.query(query, [id]);
  if (result.rowCount < 1) {
    const err = new AppError({
      msg: "Product not found",
      statusCode: 404,
    });
    throw err;
  }
  return {
    data: result.rows ?? [],
    total: result.rowCount ?? 0,
  };
};
export const getProductByIdUsingPrisma = async (id) => {
  try {
    const result = await prisma.product.findUnique({
      where:{id: id}
    })
    if(!result){
      throw new AppError({ msg: "Product not found", statusCode: 404 });
    }
    return result;
  } catch (error) {
    throw error
  }
};

export const postProduct = async (productData) => {
  const { name, price, sku, stock } = productData;
  const query = `INSERT INTO products (name, price, sku, stock)
VALUES ($1, $2, $3, $4)
RETURNING *
`;
  const values = [name, price, sku, stock];
  try {
    const result = await poll.query(query, values);
    console.log(result);
    return result.rows;
  } catch (error) {
    if (error.code == "23505") {
      const key =
        error.constraint == "products_sku_key"
          ? "sku"
          : error.constraint == "products_name_unique"
            ? "name"
            : error.constraint;
      const msg = `product ${key} is already exist`;
      const err = new AppError({
        msg,
        statusCode: 409,
      });

      throw err;
    }
    throw error;
  }
};
export const postProductUsingPrisma = async (productData) => {
  try {
    const result = await prisma.product.create({
      data:productData
    })
    console.log(result);
    return result;
  } catch (error) {
    if (error.code == "P2002") {
      const target = error.meta?.target;
      const key = Array.isArray(target) ? target[0] : target || "field";
      const msg = `product ${key} is already exist`;
      const err = new AppError({
        msg,
        statusCode: 409,
      });

      throw err;
    }
    throw error;
  }
};

export const updateProductById = async (id, payload) => {
  try {
    const { name, price, sku, stock } = payload;
    const query = `UPDATE products SET 
        name= $1, price= $2, sku= $3, stock=$4
        WHERE id=$5
        RETURNING *`;
    const result = await poll.query(query, [name, price, sku, stock, id]);
    if (result.rowCount === 0) {
      throw new AppError({msg:"Product not found", statusCode :404});
    }
    return result.rows;
  } catch (error) {
    if (error.code == "23505") {
      const key =
        error.constraint == "products_sku_key"
          ? "sku"
          : error.constraint == "products_name_unique"
            ? "name"
            : error.constraint;
      const msg = `product ${key} is already exist`;
      const err = new AppError({
        msg,
        statusCode: 409,
      });

      throw err;
    }
    throw error;
  }
};
export const updateProductByIdUsingPrism = async (id, payload) => {
  try {
    const result = await prisma.product.update({
      where:{
        id: id
      },
      data:payload
    })
    return result;
  } catch (error) {
     if (error.code == "P2025") {
       throw new AppError({ msg: "Product not found", statusCode: 404 });
     }
    if (error.code == "P2002") {
      const target = error.meta?.target;
      const key = Array.isArray(target) ? target[0] : target ||'field'
      const msg = `product ${key} is already exist`;
      const err = new AppError({
        msg,
        statusCode: 409,
      });

      throw err;
    }
    throw error;
  }
};

export const deleteProductById = async (id) => {
  try {
    const query = `DELETE FROM products WHERE id=$1
        RETURNING *`;
    const result = await poll.query(query, [id]);
    if (result.rowCount === 0) {
      throw new AppError("Product not found", 404);
    }
    return result.rows;
  } catch (error) {
    throw error;
  }
};

export const deleteProductByIdUsingPrisma = async (id) => {
  try {
    const result = await prisma.product.delete({
      where:{id: id}
    })
    return result;
  } catch (error) {
     if (error.code == "P2025") {
       throw new AppError({ msg: "Product not found", statusCode: 404 });
     }
    throw error;
  }
};

