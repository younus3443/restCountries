async function FetchCountryByName(countryname){
    try {
    let res = await fetch(`https://restcountries.com/v3.1/name/${countryname}?fullText=true`);
    if (res.ok) {
      const data = await res.json();
      return data[0];
    }
    res = await fetch(`https://restcountries.com/v3.1/alpha/${countryname}`);
    if (res.ok) {
      const data = await res.json();
      return data[0] 
    }
  } catch (error) {
    console.error("Error fetching country:", error);
    throw error;
  }


}
export default FetchCountryByName