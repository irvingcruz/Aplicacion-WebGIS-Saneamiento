export const COLORES_RED = function(dn:number):string{
    let color = '#000000'
    if(dn === 32){
        //rojo
        color = '#F50905'
    }else if(dn === 50){
        //marron
        color = '#503C3C'
    }else if(dn === 63){
        //amarillo
        color = '#EEFA2A'
    }else if(dn === 75){
        //marron
        color = '#8F5611'
    }else if(dn === 90){
        //verder
        color = '#8CF653'
    }else if(dn === 110){
        //celeests
        color = '#53F6EA'
    }else if(dn === 160){
        //magneta
        color = '#F653EA'
    }else if(dn === 200){
        //plomo
        color = '#079C56'
    }else if(dn === 315){
        //plomo
        color = '#900C3F'
    }else if(dn === 350){
        //plomo
        color = '#133EEC'
    }
    return color;
}

export const GEO_S7_RED = {
    "type": "FeatureCollection",
    "name": "s7_red",
    "crs": { "type": "name", "properties": { "name": "urn:ogc:def:crs:OGC:1.3:CRS84" } },
    "features": []
}