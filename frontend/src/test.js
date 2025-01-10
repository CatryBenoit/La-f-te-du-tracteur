const bcrypt = require('bcryptjs');

const password = 'user1'; // à remplacer par le mot de passe que à hasher
const saltRounds = 10; // nombre de rounds de salage (plus élevé -> plus sécurisé -> plus lent)

bcrypt.genSalt(saltRounds, function(err, salt) {
    if (err) throw err;

    bcrypt.hash(password, salt, function(err, hash) {
        if (err) throw err;

        console.log('Mot de passe haché:', hash);
    });
});
