// A variable
const dateofBirth = "12/12/1980";
// Function returning a student's name
const getStudentName = () => {
  return "Write your name here";
};
// Function returning the campus name
const getCampusName = () => {
  return "UEL Campus";
};
// Exporting functions & variables
exports.getName = getStudentName;
exports.Location = getCampusName;
exports.dob = dateofBirth;
// Exporting a function with parameters
exports.Studentgrade = (marks) => {
  if (marks > 50 && marks < 70) return "B grade";
  else return "A grade";
};
