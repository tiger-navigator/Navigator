import { Meteor } from "meteor/meteor";
import { initializeGoogleAuth } from "./auth";

Meteor.startup(async () => {
  await initializeGoogleAuth();
});
