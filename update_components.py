import re

files = [
    'src/components/ui/Doodles.tsx',
    'src/components/ui/TechIcons.tsx'
]

for file in files:
    with open(file, 'r') as f:
        content = f.read()
    
    # 1. Add aria-hidden to svgs
    content = re.sub(r'<svg\s+', r'<svg aria-hidden="true" ', content)
    
    # 2. Add aria-hidden to TapeStrip div
    content = re.sub(r'<div(\s+className=\{className\}\s+style=\{\{)', r'<div aria-hidden="true"\1', content)
    
    # 3. Wrap with React.memo
    # Find all function exports
    def repl(m):
        func_name = m.group(1)
        params = m.group(2)
        body = m.group(3)
        return f"export const {func_name} = React.memo(function {func_name}({params}) {{{body}}})"
    
    content = re.sub(r'export function (\w+)\((.*?)\) \{([^}]+?return\s*\([^}]+?\s*\)\s*)\}', repl, content, flags=re.DOTALL)
    
    with open(file, 'w') as f:
        f.write(content)

print("Done")
