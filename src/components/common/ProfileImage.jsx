
function ProfileImage({
    src,
    alt = "Employee profile",
    size = "medium"
}) {
    return (
        <img
            src={src}
            alt={alt}
            className={`profile-image image-${size}`}
        />
    );
}

export default ProfileImage;
