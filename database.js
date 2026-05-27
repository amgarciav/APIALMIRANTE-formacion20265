const mongoose= require('mongoose');
const DB='mongodb+srv://anamgvsena:G7T45XVZWC6hShv6@cluster0.fuexls9.mongodb.net/almirante?appName=Cluster0';
mongoose.connect(DB)
.then(db => console.log('Base de datos conectada'))
.catch(err => console.error(err));
module.exports =mongoose;
