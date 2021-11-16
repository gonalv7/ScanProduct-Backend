const ValorationService = require('../services/valoration_service');

exports.createValoration = async (req, res) => {
  const newValoration = req.body;

  try {
    const valoration = await ValorationService.createValoration(
      newValoration
    );

    return res.status(201).json({ valoration });
  } catch (error) {
    return res.status(500).json({ message: error.toString() });
  }
};
