// // utils/smsSender.js
// const axios = require('axios');

// const SMS_BASE_URL = process.env.SMS_BASE_URL || 'https://www.smsidea.co.in';
// const SMS_USERNAME = process.env.SMS_USERNAME;
// const SMS_PASSWORD = process.env.SMS_PASSWORD;
// const SMS_SENDER_ID = process.env.SMS_SENDER_ID;

// async function sendOtpSms(mobile, otp) {
//         const message = `Your OTP is : ${otp} Thanks for using PPC Pondy`;

//   const smsUrl = `${SMS_BASE_URL}/smsstatuswithid.aspx`;
//  const params = {
//   mobile: SMS_USERNAME,
//   pass: SMS_PASSWORD,
//   senderid: SMS_SENDER_ID,
//   to: mobile.startsWith('91') ? mobile : `91${mobile}`,
//   msg: message,
//   route: 1,
//   msgtype: 'text',
//   format: 'json',
//   tempid: process.env.DLT_TEMPLATE_ID  // ✅ Add this line
// };

// console.log('Using template ID:', process.env.DLT_TEMPLATE_ID);

//   try {
//     const response = await axios.get(smsUrl, { params });
//     const data = response.data;

//     if (
//       typeof data === 'string' &&
//       data.includes('Message Id')
//     ) {
//       return { success: true, message: `OTP sent successfully. ${data}` };
//     }

//     // In case the API responds with JSON
//     if (data.status && data.status.toLowerCase() === 'success') {
//       return { success: true, message: `OTP sent successfully. Message ID: ${data.messageid}` };
//     }

//     return { success: false, message: `Failed to send OTP: ${JSON.stringify(data)}` };

//   } catch (error) {
//     return { success: false, message: `Error sending OTP: ${error.message}` };
//   }
// }

// module.exports = { sendOtpSms };


// *************************************************************************




























const axios = require('axios');

const SMS_BASE_URL = process.env.SMS_BASE_URL || 'https://www.smsidea.co.in';
const SMS_USERNAME = process.env.SMS_USERNAME;
const SMS_PASSWORD = process.env.SMS_PASSWORD;
const SMS_SENDER_ID = process.env.SMS_SENDER_ID;

async function sendOtpSms(mobile, otp) {
  const message = `Your OTP is : ${otp} Thanks for using PPC Pondy`;
  const smsUrl = `${SMS_BASE_URL}/smsstatuswithid.aspx`;

  const params = {
    mobile: SMS_USERNAME,
    pass: SMS_PASSWORD,
    senderid: SMS_SENDER_ID,
    to: mobile.startsWith('91') ? mobile : `91${mobile}`,
    msg: message,
    route: 1,
    msgtype: 'text',
    format: 'json',
    tempid: process.env.DLT_TEMPLATE_ID
  };

  try {
    const response = await axios.get(smsUrl, { params });
    const data = response.data;

    if (typeof data === 'string' && data.includes('Message Id')) {
      return { success: true, message: `OTP sent successfully. ${data}` };
    }

    if (data.status && data.status.toLowerCase() === 'success') {
      return { success: true, message: `OTP sent successfully. Message ID: ${data.messageid}` };
    }

    return { success: false, message: `Failed to send OTP: ${JSON.stringify(data)}` };

  } catch (error) {
    return { success: false, message: `Error sending OTP: ${error.message}` };
  }
}

module.exports = { sendOtpSms };





































































































































