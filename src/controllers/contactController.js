const Contact = require('../models/Contact')
const sendEmail = require('../utils/sendEmail')

exports.submitContact = async (req, res) => {
  try {
    const { name, email, phone, service, message } = req.body

    // Validate required fields
    if (!name || !email || !service || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required fields'
      })
    }

    // Save to MongoDB
    const contact = await Contact.create({ name, email, phone, service, message })

    // Send emails
    await sendEmail({ name, email, phone, service, message })

    res.status(201).json({
      success: true,
      message: 'Message sent successfully! We will contact you shortly.',
      data: contact
    })

  } catch (error) {
    console.error('Contact Error:', error.message)
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again.',
      error: error.message
    })
  }
}