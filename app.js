require("dotenv").config();

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");

const session = require("express-session");
const MongoStore = require("connect-mongo");
const flash = require("connect-flash");

const passport = require("passport");
const LocalStrategy = require("passport-local");

const User = require("./models/user");

// ================= ROUTERS =================

const listingRouter = require("./routes/listing");
const reviewRouter = require("./routes/review");
const userRouter = require("./routes/user");

// ================= DATABASE =================

const dbUrl = process.env.ATLASDB_URL;

main()
    .then(() => {
        console.log("✅ MongoDB Atlas Connected");
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect(dbUrl);
}

// ================= MONGO SESSION STORE =================
console.log("SECRET TYPE:", typeof process.env.SECRET);
console.log("SECRET VALUE:", process.env.SECRET);
const store = MongoStore.create({
    mongoUrl: dbUrl,
    crypto: {
        secret: process.env.SECRET,
    },
    touchAfter: 24 * 3600,
});

store.on("error", (err) => {
    console.log("SESSION STORE ERROR", err);
});

// ================= SESSION =================

const sessionOptions = {
    store,
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
    },
};

// ================= VIEW ENGINE =================

app.engine("ejs", ejsMate);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ================= MIDDLEWARE =================

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

// Render Deployment
if (process.env.NODE_ENV === "production") {
    app.set("trust proxy", 1);
}

app.use(session(sessionOptions));
app.use(flash());

// ================= PASSPORT =================

app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());

passport.deserializeUser(User.deserializeUser());

// ================= GLOBAL VARIABLES =================

app.use((req, res, next) => {

    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");

    res.locals.currUser = req.user;

    res.locals.mapToken = process.env.MAP_TOKEN;

    next();

});

// ================= HOME =================

app.get("/", (req, res) => {
    res.redirect("/listings");
});

// ================= ROUTES =================

app.use("/listings", listingRouter);

app.use("/listings/:id/reviews", reviewRouter);

app.use("/", userRouter);

// ================= ERROR HANDLER =================

app.use((err, req, res, next) => {

    console.log("========== ERROR ==========");

    console.log(err);

    res.status(err.status || 500).send(
        err.message || "Something Went Wrong!"
    );

});

// ================= SERVER =================

const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {

    console.log(`🚀 Server Running on Port ${PORT}`);

});