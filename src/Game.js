class Game{
    #username;
    #vida;
    #energia;
    #ki;
    #victorias;
    constructor(username){
        this.#username=username;
        this.#vida=1000;
        this.#energia=1000;
        this.#ki=1000;
        this.#victorias = 0;
    }
      // NUEVO MÉTODO PARA INCREMENTAR VICTORIAS
    ganar() {
        this.#victorias++;
    }

    getVictorias() {
        return this.#victorias;
    }
    //metodo para mostrar las estadisticas del jugador
    mostar_stats(){
        //imprime la vida de cada jugador
        console.log(`nombre: ${this.#username}`);
        console.log(`vida: ${this.#vida}`);
        console.log(`energia: ${this.#energia}`);
        console.log(`ki: ${this.#ki}`);
        
    }
getUsername() {
    return this.#username;
}


    getVida(){
        return this.#vida
    }
    getKi(){
        return this.#ki
    }
    getEnergia(){
        return this.#energia
    }
    //metodo encargado de decrementar la vida del jugador
    decremento_vida(){
        //se valida que el decremento de vida sea un numero positivo mayor a cero
        this.#vida= this.#vida - 175 >= 0 ? this.#vida - 175 : 0;
        //al aplicar el decremento se muestran los stacks actualizados
        this.mostar_stats();
    }
    decremento_vidaesp(){
        //se valida que el decremento de vida sea un numero positivo mayor a cero
        this.#vida= this.#vida - 300 >= 0 ? this.#vida - 300 : 0;
        //al aplicar el decremento se muestran los stacks actualizados
        this.mostar_stats();
    }
    //definir cuanto vamos a hacer de daño resta energia y ki del personaje
    //  que esta atacando y recibe como argumento un objeto correspondiente al jugador 
    // opuesto, esto para acceder al metodo decremento_Vida y reducir sus estatus
    atk_basico(player){
        console.log("ATAQUE BASICO");
        
        this.#energia = this.#energia - 150 >= 0 ? this.#energia - 150 : 0;
        this.#ki = this.#ki - 200 >= 0 ? this.#ki - 200 : 0;
        //decremento de vida del jugador opuesto
        player.decremento_vida();

    }
    atk_especial(player){
        console.log("ATAQUE ESPECIAL");

        this.#energia = this.#energia - 250 >= 0 ? this.#energia - 250 : 0;
        this.#ki = this.#ki - 300 >= 0 ? this.#ki - 300 : 0;
        player.decremento_vidaesp();
        

    }

    // MÉTODOS NUEVOS EN Game.js
    cargarKi() {
        console.log("CARGA DE KI");
        this.#ki = Math.min(this.#ki + 300, 1000);
        this.#energia = Math.min(this.#energia + 200, 1000);
        this.mostar_stats();
    }

    curar() {
        console.log("SEMILLA DEL ERMITAÑO");
        this.#vida = 1000;
        this.#energia = 1000;
        this.#ki = 1000;
        this.mostar_stats();
    }

}
let player1=new Game("Goku");
let player2=new Game("Vegeta");
player1.atk_basico(player2);           
player2.atk_especial(player1);


export default Game;