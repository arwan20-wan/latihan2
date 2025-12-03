interface BlogProp {
    params: { id: string; title: string};
}

export default function BlogDetail({params}: BlogProp){
    return <h1> Detail Blog ID: 1945 </h1>;
}