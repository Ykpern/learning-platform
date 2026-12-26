const a=require('node:assert/strict');const {score}=require('./app');a.equal(score([1,0,0]),3);a.equal(score([0,0,1]),1);console.log('Quiz tests passed');
