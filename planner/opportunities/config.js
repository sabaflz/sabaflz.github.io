/* Tells ../sync.js to run the Opportunities tab: its own data file and visibility,
   same admin password and GitHub token as the course planner. */
window.PLANNER_CONFIG = {
  label: "Opportunities",
  gradPlan: false,
  app: "OppsApp",
  statePath: "planner/data/opportunities.json",
  stateUrl: "../data/opportunities.json",
  adminUrl: "../data/admin.json",
  backupType: "sf-opps-backup",
  isBackup: function (d) { return Array.isArray(d.items); },
  empty: { v: 1, items: [], refs: [] },
  publicWarning: "Make the opportunities tracker visible to everyone? Every item, verdict and note will be readable by anyone with the link. They still can't change anything."
};
