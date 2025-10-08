
// 🏆 Code Question 1
/*
 const hamburger = { name: "Cheese Burger", weight: 250 };
const secondBurger = hamburger;
secondBurger.name = 'Double Cheese Burger';
secondBurger.weight = 500;

console.log(hamburger.name); // ?
console.log(secondBurger.name ); // ? 
// */

//Domanda 1:Senza lanciare il codice, riesci a prevedere cosa viene stampato in console?
// Risposta 1 Entrambi stampano Double Cheese Burger.

//Domanda 2: Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?
// Risposta 2:  l'oggetto e' solo 1.

//🏆 Code Question 2
/*  const hamburger = { 
    name: "Cheese Burger", 
    weight: 250,
    ingredients: ["Cheese", "Meat", "Bread", "Tomato"]
};

const secondBurger = {...hamburger};
secondBurger.ingredients[0] = "Salad";

console.log(hamburger.ingredients[0]); // ?
console.log(secondBurger.ingredients[0]); // ? */


/* 
Domanda 1:Senza lanciare il codice, riesci a prevedere cosa viene stampato in console?
Risposta 1: Entrambi i console.log stamperanno "Salad".

Domanda 2:
Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?
Risposta 2: 2 oggetti
 */

//🏆 Code Question 3

/* const hamburger = { 
    name: "Cheese Burger", 
    weight: 250,
    maker: {
        name: "Anonymous Chef",
        restaurant: {
            name: "Hyur's Burgers",
            address: "Main Street, 123",
            isOpen: true,
        },
        age: 29
    }
};

const secondBurger = structuredClone(hamburger);
const thirdBurger = structuredClone(hamburger); */

// Domanda1: Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?  Risposta: 3

//🏆 Code Question 4

/* const chef = {
    name: "Chef Hyur",
    age: 29,
    makeBurger: (num = 1) => {
        console.log(`Ecco ${num} hamburger per te!`);
    },
}

const restaurant = {
    name: "Hyur's Burgers",
    address: {
        street: 'Main Street',
        number: 123,
    },
    openingDate: new Date(2025, 3, 11),
    isOpen: false,
}; */

/* 
Domanda 1:
Qual è il metodo migliore per clonare l’oggetto chef, e perché?
Risposta 1: metoto operatore spread , glia ltri metodi non posso copiare funzioni.
Domanda 2:
Qual è il metodo migliore per clonare l’oggetto restaurant, e perché?
Risposta 2: il metodo migliore e' structuredClone(restaurant)*/

//🏆 Code Question 5
/* const hamburger = {
    name: "Cheese Burger",
    weight: 250,
    maker: {
        name: "Anonymous Chef",
        restaurant: {
            name: "Hyur's Burgers",
            address: "Main Street, 123",
            isOpen: true,
        },
        age: 29
    }
};

const newRestaurant = { ...hamburger.maker.restaurant };
newRestaurant.name = "Hyur's II";
newRestaurant.address = "Second Street, 12";

const secondBurger = { ...hamburger };
secondBurger.maker.restaurant = newRestaurant;
secondBurger.maker.name = "Chef Hyur";

console.log(hamburger.maker.name); // ?
console.log(secondBurger.maker.name); // ?
console.log(hamburger.maker.restaurant.name); // ?
console.log(secondBurger.maker.restaurant.name); // ? */ 

/* 
Domanda 1:
Senza lanciare il codice, riesci a prevedere cosa viene stampato in console?

Risposta 1:
console.log(hamburger.maker.name); // Chef Hyur
console.log(secondBurger.maker.name); // Chef Hyur
console.log(hamburger.maker.restaurant.name); // Hyur's II
console.log(secondBurger.maker.restaurant.name); // Hyur's II

Domanda 2:
Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?

Risposta 2:
Sono stati creati 5 oggetti
*/


//🏆 Code Question 6-
/* 
const chef = {
	name: "Chef Hyur",
	age: 29,
	makeBurger: (num = 1) => {
		console.log(`Ecco ${num} hamburger per te!`);
	},
	restaurant: {
		name: "Hyur's Burgers",
		welcomeClient: () => {
			console.log("Benvenuto!");
		},
		address: {
			street: 'Main Street',
			number: 123,
			showAddress: () => {
				console.log("Main Street 123");
			}
		},
		isOpen: true,
	}
}
 */


/*   
Qual è il metodo migliore per clonare l’oggetto chef, e perché?

Risposta:
si usa l'operatore spread, perche copia anche le funzioni.
Gli altri metodi  non copiano le funzioni.
  */

