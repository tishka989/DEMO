import jwt from "jsonwebtoken";

const authMiddleware = async (req, res, next) => {
    let token = req.header("token") || req.header("Authorization");
    console.log("RAW TOKEN:", token); // ← что реально приходит

    if (!token) {
        return res.json({ success: false, message: "Not Authorized: No Token" });
    }

    if (token.startsWith("Bearer ")) {
        token = token.slice(7);
    }

    try {
        console.log("VERIFY SECRET:", process.env.JWT_SECRET); // ← какой секрет при верификации
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log("DECODED:", decoded); // ← что получилось после расшифровки
        req.body.userId = decoded.id;
        next();
    } catch (err) {
        console.error("JWT ERROR:", err.message);
        res.json({ success: false, message: "Not Authorized: " + err.message });
    }
};

export default authMiddleware;
