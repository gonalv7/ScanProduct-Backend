const EstablishmentService = require('../services/establishment_service');

exports.createEstablishment = async (req, res) => {
  const newEstablishment = req.body;

  try {
    const establishment = await EstablishmentService.createEstablishment(
      newEstablishment
    );

    return res.status(201).json({ establishment });
  } catch (error) {
    return res.status(500).json({ message: error.toString() });
  }
};

exports.getEstablishmentByName = async (req, res) => {
  const { name } = req.params;
  
  try {
    const establishment = await EstablishmentService.getEstablishmentByName(
      name
    );

    return res.status(200).json(establishment);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

