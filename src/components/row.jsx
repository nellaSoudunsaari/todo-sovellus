/* Component for each inidvidual task */
export default function Row({item,deleteTask}){
    return(
        <li>
            {item.description}
            <button className='deleteBtn' onClick={() =>
                deleteTask(item.id)}>Delete</button>
        </li>
    )
}