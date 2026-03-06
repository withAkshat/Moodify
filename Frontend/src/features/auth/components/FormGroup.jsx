
const FormGroup = ({ placeholder, label, onChange, value }) => {
  return (
    <div className='form-group'>
         {/* <label htmlFor={label}>{placeholder}</label> */}
            <input type={label == "password" ? "password": "text"} id={label} placeholder={placeholder} value={value} onChange={onChange} />
    </div>
  )
}

export default FormGroup
