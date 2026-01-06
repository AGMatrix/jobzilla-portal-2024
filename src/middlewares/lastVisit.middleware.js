//uses cookies to track the last visit time of a user

const setLastVisit = (req, res, next) => {
    if (req.cookies.setLastVisit) {
        res.locals.lastVisit = new Date(req.cookies.lastVisit).toLocaleString();
    }
    else{
        res.locals.lastVisit = null;
    }

    res.cookie('lastVisit', new Date().toISOString(),{
        maxAge: 7 *24 * 60 * 60 * 1000, // 7 days
        httpOnly: true
    });
    next();
};

export default setLastVisit;
