// Code which demonstrate the Use of `this` keyword.

const student= {
    name: 'rajat',
    age: 22, 
    eng: 78,
    math: 83,
    sci: 93,
    getAvg: function(){
        return ( this.eng + this.math + this.sci)/3;
    }
};