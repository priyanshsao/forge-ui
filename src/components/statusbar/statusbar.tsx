import { Flex } from '@radix-ui/themes';
import { StatusbarItem } from '../statusbar/statusbarItem.tsx';
import { StatusbarData, type Provider } from '../store/statusbar.ts';

// Todo: Use notification store
// Todo: Use project provider store
// providers = useContext(ProjectProviderContext);

interface props {
  providers: Provider[];
}

export const Statusbar = function ({ providers }: props) {
  return (
    <Flex
      width="100%"
      height="42px"
      minHeight="42px"
      minWidth="700px"
      position="sticky"
      bottom="0"
      pr="12px"
      justify="between"
      className="bg-(--gray-3) border-t border-(--gray-6)">
      <Flex gap="12px">
        {providers.map((provider, index) => (
          <StatusbarItem
            key={index}
            title={provider.Name}
            description={`${provider.Name}`} // Todo: replace state with badge
            icon={provider.Icon}
            loading={provider.State === 'connecting'}
            active={provider.State === 'active'}
            disabled={provider.State === 'inactive'}
            onClick={() => null} // Todo: Add change in page functionality using router
          />
        ))}
      </Flex>
      <Flex gap="12px">
        {StatusbarData.map((data, index) => (
          <StatusbarItem key={index} {...data} onClick={() => null} /> // Todo: add onclick feature.
        ))}
      </Flex>
    </Flex>
  );
};
