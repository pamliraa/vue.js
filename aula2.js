const{createApp}= Vue;

const componentBotao = {
    template: '<button @click="alerta()">{{mensagem}}</button>',
    methods: {
        alerta(){
            alert(this.mensagem);
        }
    },
    props:{
        mensagem: {
            type: String,
            default: 'Olá, Mundo!'
        }
    }
}

 const app = createApp({
    components: {
        'botao-clique' : componentBotao,
    },
    data(){
        return{
          numero: 0,
          resultadoSoma: 0,
          valorNumero: 0,
          itens: [
            {nome: 'item 1', preco: 10},
            {nome: 'item 2', preco: 20},
            {nome: 'item 3', preco: 30}
          ]
        }
    },
    methods: {
        somar(){
            this.resultadoSoma += this.numero;
            this.numero = 0;
        },
        alertaMensagem(){
            alert('Botão do componente foi clicado!');
        }
    },
    watch:{
        valorNumero(novoValor, ValorAntigo){
            if(novoValor>= 10){
                alert('Valor máximo atingido!');
                this.valorNumero = 0;
            }else{
                alert(`O valor mudou de ${ValorAntigo} para ${novoValor}`)
            }
        }
    }
}); 

app.mount('#app')
    