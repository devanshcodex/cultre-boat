// Site-wide settings. Nothing secret lives here: this file is public.
export const config = {
  // Where Ride (the chat assistant) sends questions. On Netlify, /api/ride is redirected to
  // the serverless function in netlify/functions/ride.js. If it can't be reached, Ride
  // quietly falls back to built-in quick answers.
  chatEndpoint: '/api/ride',

  // Optional: paste a Formspree / Getform URL to make the contact form really send.
  formEndpoint: '',

  // How many feed posts load at a time in Our Work.
  feedBatchSize: 6
};
