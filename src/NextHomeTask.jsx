const NextHomeTask = (props) => {
  return (
    <li className="hm_list_item">
      <a href={props.href} className="HomeTaskLink">Homework - {props.number}</a>
    </li>
  )
}
export default NextHomeTask