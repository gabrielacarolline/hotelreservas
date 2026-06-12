const urlQuartos = "http://localhost:3000/quartos";
const urlReservas = "http://localhost:3000/reservas";

let quartoSelecionado = null;

// =================== TROCA DE TELAS ===================

function mostrar(pagina){

    document.getElementById("quartos").style.display = "none";
    document.getElementById("cadastroQuarto").style.display = "none";
    document.getElementById("reservas").style.display = "none";
    document.getElementById("cadastroReserva").style.display = "none";

    document.getElementById(pagina).style.display = "block";

    if(pagina === "quartos"){
        carregarQuartos();
    }

    if(pagina === "reservas"){
        carregarReservas();
    }
}

// =================== QUARTOS ===================

async function carregarQuartos(){

    try{

        const response = await fetch(
            `${urlQuartos}/listar`
        );

        const quartos = await response.json();

        const tabela =
            document.getElementById("listaQuartos");

        tabela.innerHTML = "";

        quartos.forEach(quarto => {

            tabela.innerHTML += `
                <tr>

                    <td>${quarto.numero}</td>

                    <td>${quarto.tipo}</td>

                    <td>

                        <button
                            class="btn-ver"
                            onclick="verReservas(${quarto.id})">
                            Ver Reservas
                        </button>

                        <button
                            class="btn-excluir"
                            onclick="excluirQuarto(${quarto.id})">
                            Excluir
                        </button>

                    </td>

                </tr>
            `;
        });

    }catch(err){

        console.log(err);
        alert("Erro ao carregar quartos.");

    }
}

// =================== CADASTRAR QUARTO ===================

document
.getElementById("formQuarto")
.addEventListener("submit", async (e)=>{

    e.preventDefault();

    const novo = {

        numero:
            document.getElementById("numero").value,

        tipo:
            document.getElementById("tipo").value

    };

    try{

        await fetch(
            `${urlQuartos}/cadastrar`,
            {
                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify(novo)
            }
        );

        alert("Quarto cadastrado!");

        document
        .getElementById("formQuarto")
        .reset();

        mostrar("quartos");

    }catch(err){

        console.log(err);
        alert("Erro ao cadastrar quarto.");

    }

});

// =================== EXCLUIR QUARTO ===================

async function excluirQuarto(id){

    if(
        !confirm(
            "Deseja excluir este quarto?"
        )
    ){
        return;
    }

    try{

        await fetch(
            `${urlQuartos}/excluir/${id}`,
            {
                method:"DELETE"
            }
        );

        alert("Quarto excluído.");

        carregarQuartos();

    }catch(err){

        console.log(err);
        alert("Erro ao excluir quarto.");

    }

}

// =================== VER RESERVAS ===================

async function verReservas(id){

    quartoSelecionado = id;

    mostrar("reservas");

    await carregarReservas();
}

// =================== RESERVAS ===================

async function carregarReservas(){

    try{

        const response =
            await fetch(
                `${urlReservas}/listar`
            );

        const reservas =
            await response.json();

        const responseQuartos =
            await fetch(
                `${urlQuartos}/listar`
            );

        const quartos =
            await responseQuartos.json();

        const tabela =
            document.getElementById(
                "listaReservas"
            );

        tabela.innerHTML = "";

        if(quartoSelecionado){

            const quarto =
                quartos.find(
                    q => q.id === quartoSelecionado
                );

            document.getElementById(
                "infoQuarto"
            ).innerHTML = `
                <h3>
                    Quarto ${quarto.numero}
                </h3>

                <p>
                    Tipo: ${quarto.tipo}
                </p>
                <br>
            `;

        }

        const filtradas =
            quartoSelecionado
            ? reservas.filter(
                r =>
                r.quartoId === quartoSelecionado
              )
            : reservas;

        filtradas.forEach(reserva => {

            const entrada =
                new Date(
                    reserva.dataEntrada
                ).toLocaleDateString("pt-BR");

            const saida =
                new Date(
                    reserva.dataSaida
                ).toLocaleDateString("pt-BR");

            tabela.innerHTML += `
                <tr>

                    <td>${reserva.id}</td>

                    <td>${reserva.hospede}</td>

                    <td>${entrada}</td>

                    <td>${saida}</td>

                    <td>${reserva.quartoId}</td>

                    <td>

                        <button
                            class="btn-excluir"
                            onclick="excluirReserva(${reserva.id})">

                            Excluir

                        </button>

                    </td>

                </tr>
            `;
        });

    }catch(err){

        console.log(err);
        alert("Erro ao carregar reservas.");

    }
}

// =================== CADASTRAR RESERVA ===================

document
.getElementById("formReserva")
.addEventListener("submit", async (e)=>{

    e.preventDefault();

    const novaReserva = {

        hospede:
            document.getElementById("hospede").value,

        dataEntrada:
            document.getElementById("entrada").value,

        dataSaida:
            document.getElementById("saida").value,

        quartoId:
            Number(
                document.getElementById("quartoId").value
            )
    };

    try{

        await fetch(
            `${urlReservas}/cadastrar`,
            {
                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify(
                    novaReserva
                )
            }
        );

        alert("Reserva cadastrada!");

        document
        .getElementById("formReserva")
        .reset();

        mostrar("reservas");

    }catch(err){

        console.log(err);
        alert("Erro ao cadastrar reserva.");

    }

});

// =================== EXCLUIR RESERVA ===================

async function excluirReserva(id){

    if(
        !confirm(
            "Deseja excluir esta reserva?"
        )
    ){
        return;
    }

    try{

        await fetch(
            `${urlReservas}/excluir/${id}`,
            {
                method:"DELETE"
            }
        );

        alert("Reserva excluída.");

        carregarReservas();

    }catch(err){

        console.log(err);
        alert("Erro ao excluir reserva.");

    }

}

// =================== INICIAR ===================

mostrar("quartos");