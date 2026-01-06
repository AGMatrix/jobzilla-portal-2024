// only logged in users can access

const auth = (req,res,next) => {
    if (req.session.userEmail) {
        next();
    }
    else {
        res.redirect('/login');
    }
};

export default auth;