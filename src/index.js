import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../dist/public/css/style.css';
import Game from './Game.js';
import Swal from 'sweetalert2';

let player1;
let player2;

let personaje1 = "";
let personaje2 = "";
let usosSemilla1 = 3;
let usosSemilla2 = 3;
let turno = 1;
let victorias1 = 0;
let victorias2 = 0;

const estaAlMaximo = (jugador) => {
  return jugador.getKi() >= 1000 && jugador.getEnergia() >= 1000 && jugador.getVida() >= 1000;
};

const estaTodoAlMaximo = (jugador) => {
  return jugador.getKi() >= 1000 && jugador.getEnergia() >= 1000 && jugador.getVida() >= 1000;
};

let btn_py1 = document.getElementById("btn_py1");
let btn_py2 = document.getElementById("btn_py2");
let seleccion1 = document.getElementById("seleccion_personaje1");
let seleccion2 = document.getElementById("seleccion_personaje2");

const fondos = [
  "goku-de-dragon-ball_3840x2160_xtrafondos.com (1).jpg",
  "goku-de-dragon-ball_3840x2160_xtrafondos.com.jpg",
  "goku-dragon-ball_3840x2160_xtrafondos.com.jpg",
  "goku-vs-vegeta-ilustracion_5120x2880_xtrafondos.com.jpg",
  "goku-y-shen-long-12349.jpg",
];


const accionesPersonajes = {
  Cell: {
    basico: {
      img: "Cell/basico.png",
      msj: "¡Muereeee!"
    },
    especial: {
      img: "Cell/especial.png",
      msj: "¡Te voy a destrozar!"
    },
    semilla: {
      img: "Cell/curar.png",
      msj: "¡He recuperado mi poder!"
    },
    ki: {
      img: "Cell/energia.png",
      msj: "¡AAAHHHHH!"
    }
  },
  Gogueta: {
    basico: {
      img: "Gogueta/basico.png",
      msj: "¡Muereeee!"
    },
    especial: {
      img: "Gogueta/especial.png",
      msj: "¡Te voy a destrozar!"
    },
    semilla: {
      img: "Gogueta/curar.png",
      msj: "¡He recuperado mi poder!"
    },
    ki: {
      img: "Gogueta/energia.png",
      msj: "¡AAAHHHHH!"
    }
  },
  Gohan: {
    basico: {
      img: "Gohan/basico.png",
      msj: "¡Muereeee!"
    },
    especial: {
      img: "Gohan/especial.png",
      msj: "¡Te voy a destrozar!"
    },
    semilla: {
      img: "Gohan/curar.png",
      msj: "¡He recuperado mi poder!"
    },
    ki: {
      img: "Gohan/energia.png",
      msj: "¡AAAHHHHH!"
    }
  },
  Goku: {
    basico: {
      img: "Goku/basico.png",
      msj: "¡Muereeee!"
    },
    especial: {
      img: "Goku/especial.png",
      msj: "¡Te voy a destrozar!"
    },
    semilla: {
      img: "Goku/curar.png",
      msj: "¡He recuperado mi poder!"
    },
    ki: {
      img: "Goku/energia.png",
      msj: "¡AAAHHHHH!"
    }
  },
  Pikoro: {
    basico: {
      img: "Pikoro/basico.png",
      msj: "¡Muereeee!"
    },
    especial: {
      img: "Pikoro/especial.png",
      msj: "¡Te voy a destrozar!"
    },
    semilla: {
      img: "Pikoro/curar.png",
      msj: "¡He recuperado mi poder!"
    },
    ki: {
      img: "Pikoro/energia.png",
      msj: "¡AAAHHHHH!"
    }
  },
  Trunks: {
    basico: {
      img: "Trunks/basico.png",
      msj: "¡Muereeee!"
    },
    especial: {
      img: "Trunks/especial.png",
      msj: "¡Te voy a destrozar!"
    },
    semilla: {
      img: "Trunks/curar.png",
      msj: "¡He recuperado mi poder!"
    },
    ki: {
      img: "Trunks/energia.png",
      msj: "¡AAAHHHHH!"
    }
  },
  Veguetta: {
    basico: {
      img: "Veguetta/basico.png",
      msj: "¡Muereeee!"
    },
    especial: {
      img: "Veguetta/especial.png",
      msj: "¡Te voy a destrozar!"
    },
    semilla: {
      img: "Veguetta/curar.png",
      msj: "¡He recuperado mi poder!"
    },
    ki: {
      img: "Veguetta/energia.png",
      msj: "¡AAAHHHHH!"
    }
  },
  Veguito: {
    basico: {
      img: "Veguito/basico.png",
      msj: "¡Muereeee!"
    },
    especial: {
      img: "Veguito/especial.png",
      msj: "¡Te voy a destrozar!"
    },
    semilla: {
      img: "Veguito/curar.png",
      msj: "¡He recuperado mi poder!"
    },
    ki: {
      img: "Veguito/energia.png",
      msj: "¡AAAHHHHH!"
    }
  },
  Moro: {
    basico: {
      img: "Moro/basico.png",
      msj: "¡Muereeee!"
    },
    especial: {
      img: "Moro/especial.png",
      msj: "¡Te voy a destrozar!"
    },
    semilla: {
      img: "Moro/curar.png",
      msj: "¡He recuperado mi poder!"
    },
    ki: {
      img: "Moro/energia.png",
      msj: "¡AAAHHHHH!"
    }
  },
  GokuBlack: {
    basico: {
      img: "GokuBlack/basico.png",
      msj: "¡Muereeee!"
    },
    especial: {
      img: "GokuBlack/especial.png",
      msj: "¡Te voy a destrozar!"
    },
    semilla: {
      img: "GokuBlack/curar.png",
      msj: "¡He recuperado mi poder!"
    },
    ki: {
      img: "GokuBlack/energia.png",
      msj: "¡AAAHHHHH!"
    }
  }
};


const fondoAleatorio = () => {
  const indice = Math.floor(Math.random() * fondos.length);
  return `./public/img/fondos/${fondos[indice]}`;
};


const alertaAtk = (personaje,accion) => {
    let timerInterval;
    Swal.fire({
        title: accionesPersonajes[personaje][accion].msj,
        imageUrl: `./public/img/${accionesPersonajes[personaje][accion].img}`,
        imageWidth: 800,
        imageHeight: 800,
        background: "none",
        html: "<b></b>",
        backdrop:"rgba(255, 157, 0, 1)",
        timer: 2000,
        showConfirmButton: false,
        willClose: () => {
            clearInterval(timerInterval);
        }
    });
}

               
const cambiar_seleccion = (botones, seleccionado, color) => {
  botones.forEach(btn => {
    if (seleccionado === btn.querySelector("img").title) {
      btn.classList.remove(color);
      btn.classList.add("btn-warning");
    } else {
      btn.classList.remove("btn-warning");
      btn.classList.add(color);
    }
  });
};

seleccion1.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", (evento) => {
    cambiar_seleccion(seleccion1.querySelectorAll("button"), evento.target.title, "btn-danger");
    personaje1 = evento.target.title;
  });
});

seleccion2.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", (evento) => {
    cambiar_seleccion(seleccion2.querySelectorAll("button"), evento.target.title, "btn-primary");
    personaje2 = evento.target.title;
  });
});

const ocultar_Seleccion1 = () => {
  if (player1 && personaje1 !== "") {
    document.getElementById("jugador1").classList.add("d-none");
    document.getElementById("nombre_personaje1").innerText = personaje1;
  }
};

const ocultar_Seleccion2 = () => {
  if (player2 && personaje2 !== "") {
    document.getElementById("jugador2").classList.add("d-none");
    document.getElementById("nombre_personaje2").innerText = personaje2;
  }
};


const batalla = () => {
  if (player1 && player2 && personaje1 !== "" && personaje2 !== "") {
    document.getElementById("batalla").classList.remove("d-none");
    document.getElementById("seleccion_jugadores").classList.add("d-none");

    
    document.body.style.backgroundImage = `url('${fondoAleatorio()}')`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
    document.body.style.backgroundRepeat = "no-repeat";

    Swal.fire({
      icon: 'info',
      title: '¡Batalla iniciada!',
      text: 'Empieza atacando el Jugador 1',
    });
  }
};


btn_py1.addEventListener("click", () => {
  let user_py1 = document.getElementById("username_py1").value;

  if (user_py1 === "" || personaje1 === "") {
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: user_py1 === ""
        ? 'El nombre del jugador 1 no puede estar vacío'
        : 'El jugador 1 debe seleccionar un personaje',
    });
    return;
  }

  player1 = new Game(user_py1);
  document.getElementById("username1").innerText = user_py1;
  document.getElementById("img_personaje1").src = `./public/img/${personaje1}/base.png`;

  ocultar_Seleccion1();
  batalla();
});

btn_py2.addEventListener("click", () => {
  let user_py2 = document.getElementById("username_py2").value;

  if (user_py2 === "" || personaje2 === "") {
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: user_py2 === ""
        ? 'El nombre del jugador 2 no puede estar vacío'
        : 'El jugador 2 debe seleccionar un personaje',
    });
    return;
  }

  player2 = new Game(user_py2);
  document.getElementById("username2").innerText = user_py2;
  document.getElementById("img_personaje2").src = `./public/img/${personaje2}/base.png`;

  ocultar_Seleccion2();
  batalla();
});

const esTurno = (jugador) => turno === jugador;

const cambiarTurno = () => {
  turno = turno === 1 ? 2 : 1;

};


//  Validación segura antes de permitir ataques
const safeAction = (condition, jugador, action) => {
  if (!condition) {
    Swal.fire({
      icon: 'error',
      title: 'Combate no disponible',
      text: 'Ambos jugadores deben estar listos antes de iniciar la batalla.',
    });
    return;
  }
  if (!esTurno(jugador)) {
    Swal.fire({
      icon: 'warning',
      title: 'No es tu turno',
      text: 'Debes esperar a que el otro jugador termine su movimiento.',
    });
    return;
  }
  action();

};


const verificarGanador = () => {
    if (player1.getVida() === 0 || player2.getVida() === 0) {
        let ganador, personajeGanador;

        if (player1.getVida() === 0) {
            ganador = player2.getUsername();
            personajeGanador = personaje2;
            victorias2++; // Incrementa victorias del jugador 2
        } else {
            ganador = player1.getUsername();
            personajeGanador = personaje1;
            victorias1++; // Incrementa victorias del jugador 1
        }

        // Actualizar historial en la interfaz
        document.getElementById("historial1").innerText = `Victorias Jugador 1: ${victorias1}`;
        document.getElementById("historial2").innerText = `Victorias Jugador 2: ${victorias2}`;

        Swal.fire({
            title: `¡${ganador} gana!`,
            text: '¿Quieres una revancha o empezar de nuevo?',
            imageUrl: `./public/img/${personajeGanador}/base.png`,
            imageWidth: 200,
            imageHeight: 200,
            showDenyButton: true,
            confirmButtonText: 'Revancha',
            denyButtonText: 'Empezar de nuevo',
        }).then((result) => {
            if (result.isConfirmed) {
                // reiniciar stats de los jugadores
                player1.curar();
                player2.curar();

                // actualizar barras
                document.getElementById("vida1").style.width = `${player1.getVida()/10}%`;
                document.getElementById("vida1").innerText = player1.getVida();
                document.getElementById("energia1").style.width = `${player1.getEnergia()/10}%`;
                document.getElementById("energia1").innerText = player1.getEnergia();
                document.getElementById("ki1").style.width = `${player1.getKi()/10}%`;
                document.getElementById("ki1").innerText = player1.getKi();

                document.getElementById("vida2").style.width = `${player2.getVida()/10}%`;
                document.getElementById("vida2").innerText = player2.getVida();
                document.getElementById("energia2").style.width = `${player2.getEnergia()/10}%`;
                document.getElementById("energia2").innerText = player2.getEnergia();
                document.getElementById("ki2").style.width = `${player2.getKi()/10}%`;
                document.getElementById("ki2").innerText = player2.getKi();
            } else if (result.isDenied) {
                reiniciarJuego();
            } else {
              
              reiniciarJuego();
            }
        });
        return true;
    }
    return false;
};

const reiniciarJuego = () => {
  // Reiniciar variables globales
  personaje1 = "";
  personaje2 = "";
  usosSemilla1 = 3;
  usosSemilla2 = 3;
  turno = 1;

  // Limpiar texto de los jugadores
  document.getElementById("username_py1").value = "";
  document.getElementById("username_py2").value = "";
  document.getElementById("nombre_personaje1").innerText = "";
  document.getElementById("nombre_personaje2").innerText = "";

  // Restaurar botones de semilla
  document.getElementById("btn_semilla1").innerText = "Semilla Ermitaño (3)";
  document.getElementById("btn_semilla2").innerText = "Semilla Ermitaño (3)";

  // Mostrar de nuevo la selección
  document.getElementById("jugador1").classList.remove("d-none");
  document.getElementById("jugador2").classList.remove("d-none");
  document.getElementById("seleccion_jugadores").classList.remove("d-none");
  document.getElementById("batalla").classList.add("d-none");

  // Restaurar imágenes
  document.getElementById("img_personaje1").src = "";
  document.getElementById("img_personaje2").src = "";

  // Reiniciar barras
  const barras = ["vida1", "energia1", "ki1", "vida2", "energia2", "ki2"];
  barras.forEach(id => {
    const barra = document.getElementById(id);
    barra.style.width = "100%";
    barra.innerText = "1000";
  });

  // Limpiar fondo
  document.body.style.backgroundImage = `url('${fondoAleatorio()}')`;
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundPosition = "center";
  document.body.style.backgroundRepeat = "no-repeat";


  // Reset jugadores
  player1 = null;
  player2 = null;

  Swal.fire({
    icon: "success",
    title: "Juego reiniciado",
    text: "Puedes elegir nuevos personajes y empezar otra batalla.",
    timer: 2000,
    showConfirmButton: false
  });
};



const puedeAtacar = (jugador) => {
  return jugador.getEnergia() > 0 && jugador.getKi() > 0;
};



//Ataque jugador 1

document.getElementById("btn_atk_basico1").addEventListener("click", () => {
  safeAction(player1 && player2, 1, () => {
    if (!puedeAtacar(player1)) {
      Swal.fire({
        icon: 'warning',
        title: 'Sin energía',
        text: 'Tu energía o ki son demasiado bajos para atacar.',
      });
      return;
    }
    player1.atk_basico(player2);
    alertaAtk(personaje1, "basico");
    document.getElementById("vida2").style.width = `${player2.getVida() / 10}%`;
    document.getElementById("vida2").innerText = `${player2.getVida()}`;
    document.getElementById("energia1").style.width = `${player1.getEnergia() / 10}%`;
    document.getElementById("energia1").innerText = `${player1.getEnergia()}`;
    document.getElementById("ki1").style.width = `${player1.getKi() / 10}%`;
    document.getElementById("ki1").innerText = `${player1.getKi()}`;
    if(!verificarGanador()) cambiarTurno();
  });
});


document.getElementById("btn_atk_especial1").addEventListener("click", () => {
  safeAction(player1 && player2, 1, () => {
    if (!puedeAtacar(player1)) {
      Swal.fire({
        icon: 'warning',
        title: 'Sin energía',
        text: 'Tu energía o ki son demasiado bajos para atacar.',
      });
      return;
    }
    player1.atk_especial(player2);
    alertaAtk(personaje1, "especial");
    document.getElementById("vida2").style.width = `${player2.getVida() / 10}%`;
    document.getElementById("vida2").innerText = `${player2.getVida()}`;
    document.getElementById("energia1").style.width = `${player1.getEnergia() / 10}%`;
    document.getElementById("energia1").innerText = `${player1.getEnergia()}`;
    document.getElementById("ki1").style.width = `${player1.getKi() / 10}%`;
    document.getElementById("ki1").innerText = `${player1.getKi()}`;
    if(!verificarGanador()) cambiarTurno();
  });
});

document.getElementById("btn_cargar_ki1").addEventListener("click", () => {
  safeAction(player1 && player2, 1, () => {
    if (estaAlMaximo(player1)) {
      Swal.fire({
        icon: 'info',
        title: 'Ki y energía al máximo',
        text: 'No puedes cargar más Ki ni energía.',
      });
      return;
    }
    player1.cargarKi();
    alertaAtk(personaje1, "ki");
    document.getElementById("ki1").style.width = `${player1.getKi() / 10}%`;
    document.getElementById("ki1").innerText = `${player1.getKi()}`;
    document.getElementById("energia1").style.width = `${player1.getEnergia() / 10}%`;
    document.getElementById("energia1").innerText = `${player1.getEnergia()}`;
    if(!verificarGanador()) cambiarTurno();
  });
});



document.getElementById("btn_semilla1").addEventListener("click", () => {
  safeAction(player1 && player2, 1, () => {
    if (estaTodoAlMaximo(player1)) {
      Swal.fire({
        icon: 'info',
        title: 'Todo al máximo',
        text: 'No necesitas usar la semilla del ermitaño.',
      });
      return;
    }
    if (usosSemilla1 > 0) {
      usosSemilla1--;
      player1.curar();
      alertaAtk(personaje1, "semilla");
      document.getElementById("vida1").style.width = `${player1.getVida() / 10}%`;
      document.getElementById("vida1").innerText = `${player1.getVida()}`;
      document.getElementById("ki1").style.width = `${player1.getKi() / 10}%`;
      document.getElementById("ki1").innerText = `${player1.getKi()}`;
      document.getElementById("energia1").style.width = `${player1.getEnergia() / 10}%`;
      document.getElementById("energia1").innerText = `${player1.getEnergia()}`;
      document.getElementById("btn_semilla1").innerText = `Semilla Ermitaño (${usosSemilla1})`;
      if(!verificarGanador()) cambiarTurno();
    } else {
      Swal.fire({
        icon: 'info',
        title: 'Sin semillas',
        text: 'Ya has usado todas tus semillas del ermitaño.',
      });
    }
  });
});




// 🔹 PLAYER 2
document.getElementById("btn_atk_basico2").addEventListener("click", () => {
  safeAction(player1 && player2, 2, () => {
    if (!puedeAtacar(player2)) {
      Swal.fire({
        icon: 'warning',
        title: 'Sin energía',
        text: 'Tu energía o ki son demasiado bajos para atacar.',
      });
      return;
    }
    player2.atk_basico(player1);
    alertaAtk(personaje2, "basico");
    document.getElementById("vida1").style.width = `${player1.getVida() / 10}%`;
    document.getElementById("vida1").innerText = `${player1.getVida()}`;
    document.getElementById("energia2").style.width = `${player2.getEnergia() / 10}%`;
    document.getElementById("energia2").innerText = `${player2.getEnergia()}`;
    document.getElementById("ki2").style.width = `${player2.getKi() / 10}%`;
    document.getElementById("ki2").innerText = `${player2.getKi()}`;
    if(!verificarGanador()) cambiarTurno();
  });
});


document.getElementById("btn_atk_especial2").addEventListener("click", () => {
  safeAction(player1 && player2, 2, () => {
    if (!puedeAtacar(player2)) {
      Swal.fire({
        icon: 'warning',
        title: 'Sin energía',
        text: 'Tu energía o ki son demasiado bajos para atacar.',
      });
      return;
    }
    player2.atk_especial(player1);
    alertaAtk(personaje2, "especial");
    document.getElementById("vida1").style.width = `${player1.getVida() / 10}%`;
    document.getElementById("vida1").innerText = `${player1.getVida()}`;
    document.getElementById("energia2").style.width = `${player2.getEnergia() / 10}%`;
    document.getElementById("energia2").innerText = `${player2.getEnergia()}`;
    document.getElementById("ki2").style.width = `${player2.getKi() / 10}%`;
    document.getElementById("ki2").innerText = `${player2.getKi()}`;
    if(!verificarGanador()) cambiarTurno();
  });
});

document.getElementById("btn_cargar_ki2").addEventListener("click", () => {
  safeAction(player1 && player2, 2, () => {
    if (estaAlMaximo(player2)) {
      Swal.fire({
        icon: 'info',
        title: 'Ki y energía al máximo',
        text: 'No puedes cargar más Ki ni energía.',
      });
      return;
    }
    player2.cargarKi();
    alertaAtk(personaje2, "ki");
    document.getElementById("ki2").style.width = `${player2.getKi() / 10}%`;
    document.getElementById("ki2").innerText = `${player2.getKi()}`;
    document.getElementById("energia2").style.width = `${player2.getEnergia() / 10}%`;
    document.getElementById("energia2").innerText = `${player2.getEnergia()}`;
    if(!verificarGanador()) cambiarTurno();
  });
});



document.getElementById("btn_semilla2").addEventListener("click", () => {
  safeAction(player1 && player2, 2, () => {
    if (estaTodoAlMaximo(player2)) {
      Swal.fire({
        icon: 'info',
        title: 'Todo al máximo',
        text: 'No necesitas usar la semilla del ermitaño.',
      });
      return;
    }
    if (usosSemilla2 > 0) {
      usosSemilla2--;
      player2.curar();
      alertaAtk(personaje2, "semilla");
      document.getElementById("vida2").style.width = `${player2.getVida() / 10}%`;
      document.getElementById("vida2").innerText = `${player2.getVida()}`;
      document.getElementById("ki2").style.width = `${player2.getKi() / 10}%`;
      document.getElementById("ki2").innerText = `${player2.getKi()}`;
      document.getElementById("energia2").style.width = `${player2.getEnergia() / 10}%`;
      document.getElementById("energia2").innerText = `${player2.getEnergia()}`;
      document.getElementById("btn_semilla2").innerText = `Semilla Ermitaño (${usosSemilla2})`;
      if(!verificarGanador()) cambiarTurno();
    } else {
      Swal.fire({
        icon: 'info',
        title: 'Sin semillas',
        text: 'Ya has usado todas tus semillas del ermitaño.',
      });
    }
  });
});

