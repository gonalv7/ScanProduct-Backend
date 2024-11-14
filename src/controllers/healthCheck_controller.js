exports.healthCheck = async (req, res) => {
    return res.status(200).json({
      message: 'App is up and running'
    });
};
