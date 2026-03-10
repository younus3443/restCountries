async function FetchAllCountries(){

    const res= await fetch("https://restcountries.com/v3.1/all?fields=name,flags,cca3,region,subregion,capital,population")
    
    if(!res.ok){
        throw new Error("failed to fetch all countries")

    }
    const data=await res.json()
    return data

}
export default FetchAllCountries