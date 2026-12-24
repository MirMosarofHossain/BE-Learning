export const createPromiseWithTimer = (fn, ms, isResolve = true) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isResolve) {
        resolve(fn());
      } else {
        const data = fn();
        reject({ data, msg: "promise rejected" });
      }
    }, ms);
  });
};

 export function sendEmail(customer) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (customer?.hasRole) {
        resolve({
          data: customer,
          msg: "Email sent successfully",
        });
      } else {
        reject({
          data: customer,
          msg: "Email sent Failed",
        });
      }
    }, 1000);
  });
}