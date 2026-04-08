import jwt from "jsonwebtoken";
import "dotenv/config";
import test from "node:test";

const authController = {
  login: (req, res) => {
    const { username, password } = req.body;
    //Aqui deberiamos validar que el usuario y la contraseña existan en la BBDD
    //por simplicidad admin y password

    if (username === "francisco" && password === "12345678") {
      //si las credenciales son correctas
      const userParaElToken = {
        id: 1,
        email: "admin@test.com",
        role: "admin",
      };
      const token = jwt.sign({ data: username }, process.env.JWT_SECRET_KEY, {
        expiresIn: "1h",
      });
      res.json({ message: "autenticado exitosamente ", token });
    } else {
      res.status(401).json({ message: "credenciales inválidas" });
    }
  },
};

export default authController;
