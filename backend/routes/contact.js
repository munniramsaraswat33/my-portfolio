const nodemailer = require('nodemailer');

// ============================
// CONTACT FORM HANDLER
// ============================

module.exports = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        // Validation
        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                status: 'error',
                message: 'All fields are required'
            });
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                status: 'error',
                message: 'Invalid email address'
            });
        }

        // Store in console for now (you can integrate with a database)
        console.log('📧 New Contact Message Received:');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log(`Name:    ${name}`);
        console.log(`Email:   ${email}`);
        console.log(`Subject: ${subject}`);
        console.log(`Message:\n${message}`);
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

        // Optional: Send email notification
        // Uncomment and configure if you want email notifications
        /*
        const transporter = nodemailer.createTransport({
            service: process.env.EMAIL_SERVICE || 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASSWORD
            }
        });

        const mailOptions = {
            from: email,
            to: process.env.PORTFOLIO_EMAIL,
            subject: `New Portfolio Contact: ${subject}`,
            html: `
                <h2>New Contact Message</h2>
                <p><strong>From:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Subject:</strong> ${subject}</p>
                <p><strong>Message:</strong></p>
                <p>${message.replace(/\n/g, '<br>')}</p>
            `
        };

        await transporter.sendMail(mailOptions);
        */

        // Success response
        res.status(200).json({
            status: 'success',
            message: 'Message received successfully! I will get back to you soon.',
            data: {
                name,
                email,
                subject,
                receivedAt: new Date().toISOString()
            }
        });

    } catch (error) {
        console.error('Contact form error:', error);
        res.status(500).json({
            status: 'error',
            message: 'Failed to process contact message',
            error: error.message
        });
    }
};
