export function getImageUrl(person) {
  return `https://i.imgur.com/${person.imageId}s.jpg`;
}

function Avatar({ person, size }) {
  return (
    <img
      className="avatar"
      src={getImageUrl(person)}
      alt={person.name}
      width={size}
      height={size}
      style={{
        borderRadius: "50%",
        objectFit: "cover"
      }}
    />
  );
}

function Props() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "20px",
        height: "100vh"
      }}
    >
      <Avatar
        size={100}
        person={{
          name: "MacBook Pro M3",
          imageId: "YfeOqp2"
        }}
      />
      <Avatar
        size={80}
        person={{
          name: "Samsung Galaxy S24 Ultra",
          imageId: "OKS67lh"
        }}
      />
      <Avatar
        size={50}
        person={{
          name: "PlayStation 5",
          imageId: "1bX5QH6"
        }}
      />
    </div>
  );
}

export { Props };