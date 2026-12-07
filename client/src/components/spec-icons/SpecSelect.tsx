import { Group, Select } from "@mantine/core"
import type { CharacterSpec } from "../../api"
import { characterSpecLabels } from "../../api/utils"
import { SpecIcon } from "./SpecIcon"

/** spec dropdown showing the spec icon next to each choice and next to the selected value */
export const SpecSelect = (props: {
    label: string
    specs: CharacterSpec[]
    value: CharacterSpec | undefined
    onChange: (spec: CharacterSpec | undefined) => void
    /** label of an empty choice, when the spec is optional */
    emptyLabel?: string
}) => {
    const data = [
        ...(props.emptyLabel ? [{ value: "", label: props.emptyLabel }] : []),
        ...props.specs.map(s => ({ value: s, label: characterSpecLabels[s] })),
    ]

    return (
        <Select
            label={props.label}
            data={data}
            value={props.value ?? (props.emptyLabel ? "" : null)}
            onChange={value => props.onChange((value || undefined) as CharacterSpec | undefined)}
            allowDeselect={false}
            leftSection={props.value && <SpecIcon spec={props.value} size={18} />}
            renderOption={({ option }) => (
                <Group gap="xs" wrap="nowrap">
                    {option.value ? (
                        <SpecIcon spec={option.value as CharacterSpec} size={20} />
                    ) : (
                        <span style={{ width: 20 }} />
                    )}
                    {option.label}
                </Group>
            )}
            maxDropdownHeight={320}
        />
    )
}
