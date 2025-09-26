const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const User = require('../models/User');

module.exports = function setupPassport() {
  passport.use(
    new GoogleStrategy(
      {
        clientID: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        callbackURL: process.env.GOOGLE_CALLBACK_URL
      },
      // verify callback
      async (accessToken, refreshToken, profile, done) => {
        try {
          // profile contains user info
          const email = profile.emails && profile.emails[0] && profile.emails[0].value;
          let user = await User.findOne({ email });
          if (!user) {
            user = await User.create({
              name: profile.displayName || 'Google User',
              email,
              password: Math.random().toString(36).slice(-8), // temporary random password
              avatar: profile.photos && profile.photos[0] && profile.photos[0].value
            });
          }
          return done(null, user);
        } catch (err) {
          return done(err, null);
        }
      }
    )
  );
};
