import React from "react";

interface Props {

}

const ErrorPage: React.FC<Props> = (props) =>{
  return (
    <div className="bg-black">
        <p className="text-5xl  text-lime-400">This is an error page , Nothing to be found here , wrong route</p>
    </div>
  );
};

export default ErrorPage;