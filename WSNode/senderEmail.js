let nodemailer = require('nodemailer');

let transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'benslimen998@gmail.com',
    pass: ''
  }
});

let mailOptions = {
  from: 'benslimen998@gmail.com',
  to: 'ahmedbens@gmail.com',
  subject: 'Sending Email using Node.js',

};

transporter.sendMail(mailOptions, function(error, info){
  if (error) {
    console.log(error);
  } else {
    console.log('Email sent: ' + info.response);
  }
});