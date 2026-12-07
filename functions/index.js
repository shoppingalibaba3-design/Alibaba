const {onCall, HttpsError} = require("firebase-functions/v2/https");
const {initializeApp} = require("firebase-admin/app");
const {getAuth} = require("firebase-admin/auth");
const {getFirestore, FieldValue} = require("firebase-admin/firestore");

initializeApp();

exports.adminSetUserPassword = onCall(
  {region: "us-central1"},
  async (request) => {
    if (!request.auth) {
      throw new HttpsError("unauthenticated", "Please sign in as an admin.");
    }

    const adminUid = request.auth.uid;
    const {targetUid, newPassword} = request.data || {};

    if (typeof targetUid !== "string" || !targetUid.trim()) {
      throw new HttpsError("invalid-argument", "A valid target user is required.");
    }
    if (typeof newPassword !== "string" || newPassword.length < 8 || newPassword.length > 128) {
      throw new HttpsError("invalid-argument", "Password must be 8 to 128 characters long.");
    }

    const db = getFirestore();
    const adminSnap = await db.collection("admins").doc(adminUid).get();

    if (!adminSnap.exists ||
        adminSnap.data().uid !== adminUid ||
        adminSnap.data().role !== "admin") {
      throw new HttpsError("permission-denied", "Only an authorized Alibaba admin can change user passwords.");
    }

    const targetSnap = await db.collection("users").doc(targetUid).get();
    if (!targetSnap.exists) {
      throw new HttpsError("not-found", "The selected user account was not found.");
    }

    try {
      await getAuth().updateUser(targetUid, {password: newPassword});
      await db.collection("adminPasswordChanges").add({
        adminUid,
        targetUid,
        targetEmail: targetSnap.data().email || "",
        changedAt: FieldValue.serverTimestamp()
      });
      return {success: true};
    } catch (error) {
      console.error("adminSetUserPassword failed:", error);
      if (error instanceof HttpsError) throw error;
      throw new HttpsError("internal", "Firebase could not update this user's password.");
    }
  }
);
