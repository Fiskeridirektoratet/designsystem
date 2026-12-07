import { IconWrapper } from "@fdir-react/components/assets";
import { Attention } from "@fdir-react/icons";

type NoResultProps = {
  query: string;
  noResultText?: string;
};

export const NoResult = ({ query, noResultText }: NoResultProps): React.JSX.Element => {
  return (
    <div className="fdir-search-dialog-v1-no-result">
      <div>
        <div className="fdir-search-dialog-v1-no-result__icon">
          <IconWrapper source={Attention} />
        </div>
        <div className="fdir-search-dialog-v1-no-result__text">
          {noResultText ? (
            noResultText
          ) : (
            <>
              <span className="fdir-search-dialog-v1-no-result__text--bold">{query}</span> ga ingen
              treff
            </>
          )}
        </div>
      </div>
    </div>
  );
};
