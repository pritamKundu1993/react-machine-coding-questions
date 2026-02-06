import {
    Accordion,
    AgeCalculator,
    ChipsInput,
    ColorExplorer,
    EvenAndOddChecker,
    GuessNumber,
    InputFocus,
    MaxCharacterCount,
    PasswordStrengthChecker,
    PasswordToggle,
    ProgressBar,
    RecipeFilterApp,
} from './components';

const items = [
    {
        title: 'What is React?',
        content: 'React is a JavaScript library for building user interfaces.',
    },
    {
        title: 'What is TypeScript?',
        content: 'TypeScript adds static typing to JavaScript.',
    },
    {
        title: 'What is an Accordion?',
        content: 'An accordion toggles visibility of content sections.',
    },
];

const App = () => {
    return (
        <div>
            <ProgressBar />
            <hr />
            <Accordion items={items} />
            <hr />
            <InputFocus />
            <hr />
            <GuessNumber />
            <hr />
            <ChipsInput />
            <hr />
            <EvenAndOddChecker />
            <hr />
            <ColorExplorer />
            <hr />
            <MaxCharacterCount />
            <hr />
            <RecipeFilterApp />
            <hr />
            <PasswordStrengthChecker />
            <hr />
            <AgeCalculator />
            <hr />
            <PasswordToggle />
        </div>
    );
};

export default App;
