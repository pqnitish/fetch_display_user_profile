const UserCard = ({name,email,city})=>{
    return(
        <div>
           <h2>{name}</h2>
           <h3>{email}</h3>
           <h4>{city}</h4>
        </div>
    )
}
export default UserCard;