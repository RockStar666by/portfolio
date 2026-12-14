import axios from 'axios';
import { Values } from '../interfaces/values';

const sendFailed = 'Message could not be sent. Please use email or Telegram.';

export const sendMessage = (values: Values) => {
  axios
    .post(
      `https://api.telegram.org/${process.env.REACT_APP_TG_BOT_TOKEN}/sendMessage`,
      {
        chat_id: process.env.REACT_APP_CHAT_ID,
        parse_mode: 'markdown',
        text: `*Name: *${values.username}\n*E-mail: *${values.email}\n\n*Message: *${values.message}`,
      }
    )
    .then((response) => {
      if (response.status === 200) {
        alert('Message sent.');
      } else {
        alert(sendFailed);
      }
    })
    .catch(() => {
      alert(sendFailed);
    });
};

export const sendFile = (fileData: FormData) => {
  axios.post(
    `https://api.telegram.org/${process.env.REACT_APP_TG_BOT_TOKEN}/sendDocument`,
    fileData,
    {
      headers: { 'Content-Type': 'multipart/form-data' },
    }
  );
};
