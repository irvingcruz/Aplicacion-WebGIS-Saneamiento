export class ItemFilterModel {
    tipoItemID:number;
    itemID:number;
    itemNombre:string;
    itemField:string;
    itemValor:string;
    itemListaValores:string[];

    clear(){
        this.tipoItemID = 1;
        this.itemID = 0
        this.itemNombre = ""
        this.itemField = ""
        this.itemValor = ""
        this.itemListaValores = []
    }
} 