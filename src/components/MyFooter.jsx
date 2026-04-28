const MyFooter = () => {
  return (
    <p
      className="text-center m-0 py-3 small bg-dark"
      style={{
        color: "#f5f5f5",
        borderTop: "2px solid #f9cd1e",
      }}
    >
      {" "}
      EPICODE - {new Date().getFullYear()}
    </p>
  );
};
export default MyFooter;
