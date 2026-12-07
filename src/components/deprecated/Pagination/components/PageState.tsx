interface PageStateProps {
  pageSize: number;
  totalNumberOfElements: number;
  currentPage: number;
}
export function PageState({ pageSize, totalNumberOfElements, currentPage }: PageStateProps) {
  const showingFrom = totalNumberOfElements > 1 ? pageSize * (currentPage - 1) + 1 : 0;
  const showingTo = pageSize * currentPage;
  const stateText = `Viser ${showingFrom}-${
    showingTo > totalNumberOfElements ? totalNumberOfElements : showingTo
  } av ${totalNumberOfElements}`;

  return <span>{stateText}</span>;
}
