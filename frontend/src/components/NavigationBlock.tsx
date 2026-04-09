import '../styles/components/_NavigationBlock.scss'
export interface Props{
    heading: string;
}
export default function NavigationBlock(props: Props) {

    return (
        <header>
            <div className="header-text">
                <h1>{props.heading}</h1>
            </div>
        </header>
    )
}