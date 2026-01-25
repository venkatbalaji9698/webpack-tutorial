import image from "./sachin.jpeg";

const Content = () => {
  return (
    <content>
      <p>This app is bundled using Webpack</p>
      <img src={image} alt="Webpack" />
    </content>
  );
};

export default Content;
