const bcrypt = require('bcryptjs');

const password = 'user1'; // Remplacez par le mot de passe que vous voulez hasher
const saltRounds = 10; // Nombre de rounds de salage (plus élevé est plus sécurisé, mais plus lent)

bcrypt.genSalt(saltRounds, function(err, salt) {
    if (err) throw err;

    bcrypt.hash(password, salt, function(err, hash) {
        if (err) throw err;

        console.log('Mot de passe haché:', hash);
    });
});
