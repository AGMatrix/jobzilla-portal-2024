import nodemailer from 'nodemailer';

const sendConfirmationEmail = async (req, res, next) => {
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    const mailOptions = {
        from: process.env.EMAIL_USER || 'noreply@jobzilla.com',
        to: req.body.email,
        subject: 'Job Application Received',
        text: `Dear ${req.body.name},\n\nThank you for applying for the position. We have received your application and will review it shortly.\n\nBest regards,\nRecruitment Team`
    };

    try{
        await transporter.sendMail(mailOptions);
        console.log('Confirmation email sent to ' + req.body.email);
        next();
    }
    catch(error){
        console.error('Error sending email: ', error);
        next();
    }
};

export default sendConfirmationEmail;