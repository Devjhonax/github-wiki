import "./input.css"

const Input = ({value, onChange}) => {
    return (
        <>
            <input value={value} onChange={onChange} placeholder="UserName/NameRepos" type="text" />
        </>
    );
};

export default Input
