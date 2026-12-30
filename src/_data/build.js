const date = new Date();
// version is added to CSS/JS links so browsers pick up changes after each deploy
export default { date, version: date.getTime().toString(36) };
