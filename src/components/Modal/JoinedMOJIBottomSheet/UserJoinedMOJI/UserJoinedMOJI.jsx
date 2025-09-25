import UserJoinedMOJIListBoard from "./UserJoinedMOJIListBoard";

const UserJoinedMOJI = ({data}) => {
    
    return(
        <div className="listjoined">
            {data && data.map((x, id) => <UserJoinedMOJIListBoard x={x} idx={id} key={id}/>)}
        </div>
    )
}

export default UserJoinedMOJI;
