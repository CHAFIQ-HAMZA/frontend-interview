import styles from './PaginatedProductListing.module.css'
export function PaginatedProductListing({name}:{name?:string}){
    const next=async ()=>{
        const fetchedData=await fetch('https://dummyjson.com/products?limit=10&skip=10');
        const data=await fetchedData.json();
        console.log(data.products);
    };
    const prev=async ()=>{
        const fetchedData=await fetch('https://dummyjson.com/products?limit=10&skip=10');
        const data=await fetchedData.json();
        console.log(data.products);
    };
    return (
        <>
            <div className={styles.divStyle}>
                <button onClick={()=>prev()}>Prev</button>
                <button onClick={()=>next()}>Next</button>
            </div>
        </>
    );
}
