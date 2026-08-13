// Available roles and their permissions
const allRoles = {
  user: [],

  admin: [
    "user.read",
    "user.create",
    "user.update",
    "user.delete",
  ],
};

// ["user", "admin"]
const roles = Object.keys(allRoles);

/* Map {
   "user" => [],
   "admin" => [
      "user.read",
      "user.create",
      "user.update",
      "user.delete"
   ]
 }
*/
const roleRights = new Map(Object.entries(allRoles));

module.exports = {
  roles,
  roleRights,
};