// controllers/homeController.js
exports.index = (req, res) => {
    const message = process.env.MESSAGE || 'Hello World!';
    res.render('index', { message });
};
