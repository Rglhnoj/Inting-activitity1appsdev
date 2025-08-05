import Profilepic from "../assets/Profile-pic.jpg"; 

function ProfilePicture() {
    return (
        <div className="cmp-profilepic">
            <img src={Profilepic} alt="Profile picture" />
        </div>
    );
}

export default ProfilePicture;