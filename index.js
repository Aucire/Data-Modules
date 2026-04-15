
require('datejs');

function combineUsers(...args) {
    const combinedObject = { users: []};
    
    for (const arr of args) {
        combinedObject.users.push(...arr);
    }

    // Add today's date in M/d/yyyy format
    combinedObject.merge_date = new Date().toString("M/d/yyyy");

    return combinedObject;
}
module.exports = {
  ...(typeof combineUsers !== 'undefined' && { combineUsers })
};

